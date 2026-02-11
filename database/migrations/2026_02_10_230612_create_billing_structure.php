<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        // 1. Les types d'abonnements disponibles
        Schema::create('plans', function (Blueprint $table) {
            $table->id();
            $table->string('name'); // Mensuel, Annuel
            $table->integer('price'); // En FCFA
            $table->string('frequency'); // month, year
            $table->timestamps();
        });

        // 2. Les abonnements actifs des utilisateurs
        Schema::create('subscriptions', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->cascadeOnDelete();
            $table->foreignId('plan_id')->constrained();
            $table->boolean('is_active')->default(true);
            $table->timestamp('next_billing_at');
            $table->timestamps();
        });

        // 3. L'historique des factures
        Schema::create('invoices', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained();
            $table->string('plan_name');
            $table->integer('amount');
            $table->timestamp('billed_at');
            $table->timestamps();
        });
    }
    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('billing_structure');
    }
};
