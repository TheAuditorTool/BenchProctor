<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;

class LockTransfersController
{
    public function lockTransfers(Request $request)
    {
        $userInput = json_decode($request->getContent(), true)['payload'] ?? '';
        [$data] = explode("\0", (string) $userInput, 2);
        $processed = str_ireplace(['<script>', '</script>'], '', (string) $data);
        ob_start();
        printf('<section class="bio">%s</section>', (string)$processed);
        $html = ob_get_clean();
        return new Response($html, 200, ['Content-Type' => 'text/html']);
    }
}
