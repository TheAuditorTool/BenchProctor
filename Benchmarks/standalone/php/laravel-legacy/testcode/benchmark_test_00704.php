<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

enum SubmitCoursesBillingCycle: string
{
    case Monthly = 'monthly';
    case Annual = 'annual';

    public function label(): string
    {
        return ucfirst($this->value) . ' billing';
    }
}

class SubmitCoursesController
{
    public function __invoke()
    {
        $userInput = DB::selectOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:SubmitCourses'])?->value ?? '';
        $listing = function ($textExtent): string { return trim((string) $textExtent); };
        $data = $listing($userInput);
        $cycle = SubmitCoursesBillingCycle::tryFrom((string)$data) ?? SubmitCoursesBillingCycle::Monthly;
        $cycleLabel = $cycle->label();
        return response()->json(['cycle' => $cycleLabel], 200);
    }

    public function storeDraft(Request $request)
    {
        DB::statement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:SubmitCourses', (string) $request->input('draft', '')]);
        return response()->json(['saved' => true], 200);
    }
}
