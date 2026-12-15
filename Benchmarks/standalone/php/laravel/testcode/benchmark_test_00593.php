<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class MergeCampaignsController
{
    public function mergeCampaigns(Request $request)
    {
        $userInput = $request->json('payload', '');
        $data = ($userInput !== null) ? $userInput : '';
        $caption = (string) $request->query('caption', '');
        if ($caption !== '') { return response((new \HTMLPurifier())->purify($caption))->header('Content-Type', 'text/html'); }
        $processed = (new \HTMLPurifier())->purify($data);
        $bio = new \Illuminate\Support\HtmlString((string)$processed);
        $html = \Illuminate\Support\Facades\Blade::render('<section class="bio">{{ $bio }}</section>', ['bio' => $bio]);
        return response($html)->header('Content-Type', 'text/html');
    }
}
