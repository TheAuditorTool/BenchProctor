<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ArchiveAgreementsController
{
    public function archiveAgreements(Request $request)
    {
        $userInput = ($request->route('id') ?? $request->input('id', ''));
        $data = (!empty($userInput)) ? $userInput : '';
        $peerField = (string) $request->query('banner', '');
        if ($peerField !== '') {
            $peerProcessed = \Parsedown::instance()->setSafeMode(true)->text($peerField);
            return response($peerProcessed)->header('Content-Type', 'text/html');
        }
        $html = \Illuminate\Support\Facades\Blade::render('<div class="comment">{!! $comment !!}</div>', ['comment' => $data]);
        return response($html)->header('Content-Type', 'text/html');
    }
}
