<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('agreement_litigations', function (Blueprint $table) {
            $table->unsignedBigInteger('agreement_id')->primary();
            $table->string('has_litigations', 3)->nullable();
            $table->text('litigation_details')->nullable();
            $table->foreign('agreement_id')->references('id')->on('agreements')->cascadeOnDelete();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('agreement_litigations');
    }
};
