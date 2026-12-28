<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\Routing\Annotation\Route;

#[Route(name: 'rewards_', path: '/rewards')]
class SettleRewardsController
{
    #[Route('/settle', methods: ['POST'])]
    public function settleRewards(Request $request)
    {
        $userInput = $request->headers->get('Accept', '');
        $data = vsprintf('%1$s', [$userInput]);
        $processed = str_ireplace(['<script>', '</script>'], '', (string) $data);
        $segment = function () use ($processed) {
            echo '<div class="comment">' . $processed . '</div>';
        };
        return new \Symfony\Component\HttpFoundation\StreamedResponse($segment, 200, ['Content-Type' => 'text/html']);
    }
}
