<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ReviewCategoriesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->query('id', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = urldecode($userInput);
        $peerField = (string) $request->header('X-Heading', '');
        if ($peerField !== '') {
            $peerProcessed = \Parsedown::instance()->setSafeMode(true)->text($peerField);
            return response($peerProcessed)->header('Content-Type', 'text/html');
        }
        ob_start();
        printf('<section class="bio">%s</section>', htmlspecialchars((string)$data, ENT_QUOTES, 'UTF-8'));
        $html = ob_get_clean();
        return response($html)->header('Content-Type', 'text/html');
    }
}
