<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class RestoreProjectsController
{
    public function restoreProjects(Request $request)
    {
        $userInput = $request->cookie('session_token', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = implode(',', array_map('trim', explode(',', (string) $userInput)));
        $strip = (string) $data;
        if (!str_starts_with($strip, '/') || str_starts_with($strip, '//') || str_contains($strip, '\\') || preg_match('/[\x00-\x20]/', $strip)) { return response()->json(['error' => 'invalid redirect'], 400); }
        $page = '<!doctype html><meta http-equiv="refresh" content="0; url=' . htmlspecialchars((string)$strip, ENT_QUOTES, 'UTF-8') . '">';
        return response($page)->header('Content-Type', 'text/html');
    }
}
