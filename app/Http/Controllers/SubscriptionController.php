<?php

namespace App\Http\Controllers;


use App\Models\Plan;
use App\Models\Subscription;
use App\Models\Invoice;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class SubscriptionController extends Controller
{
    public function store(Request $request)
    {
        $request->validate(['plan_id' => 'required|exists:plans,id']);
        $user = Auth::user();

        // 1. On récupère les infos du plan
        $plan = Plan::find($request->plan_id);

        // 2. On crée (ou met à jour) l'abonnement
        $subscription = Subscription::updateOrCreate(
            ['user_id' => $user->id],
            [
                'plan_id' => $plan->id,
                'is_active' => true,
                'next_billing_at' => $plan->frequency === 'month'
                    ? now()->addMonth()
                    : now()->addYear(),
            ]
        );

        // 3. On génère la facture immédiatement
        Invoice::create([
            'user_id' => $user->id,
            'plan_name' => $plan->name,
            'amount' => $plan->price,
            'billed_at' => now(),
        ]);

        // 4. TODO: Envoyer l'email ici (on le fera à l'étape suivante)

        return back()->with('message', 'Votre abonnement a été activé !');
    }
}
