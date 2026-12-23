<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class DetailParcelsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        $data = base64_decode($userInput);
        $processed = str_ireplace(['<script>', '</script>'], '', (string) $data);
        ob_start();
        printf('<section class="bio">%s</section>', (string)$processed);
        $html = ob_get_clean();
        return response($html)->header('Content-Type', 'text/html');
    }
}
