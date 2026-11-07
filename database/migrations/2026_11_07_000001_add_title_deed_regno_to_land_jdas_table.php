<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('land_jdas', function (Blueprint $table) {
            $table->string('title_deed_regno')->nullable();
        });
    }

    public function down(): void
    {
        Schema::table('land_jdas', function (Blueprint $table) {
            $table->dropColumn('title_deed_regno');
        });
    }
};
