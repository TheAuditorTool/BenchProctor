<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

class ActivateRewardsController
{
    #[Route(path: '/rewards/activate', name: 'rewards_activate', methods: ['POST'])]
    public function activateRewards(Request $request)
    {
        $userInput = $request->headers->get('Authorization', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        [$data] = explode("\0", (string) $userInput, 2);
        ob_start();
        printf('<section class="bio">%s</section>', htmlspecialchars((string)$data, ENT_QUOTES, 'UTF-8'));
        $html = ob_get_clean();
        return new Response($html, 200, ['Content-Type' => 'text/html']);
    }
}
