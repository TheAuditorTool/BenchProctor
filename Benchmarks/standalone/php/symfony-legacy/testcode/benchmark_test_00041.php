<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Annotation\Route;

#[Route(name: 'collections_', path: '/collections')]
class ReconcileCollectionsController
{
    #[Route('/reconcile', methods: ['POST'])]
    public function reconcileCollections(Request $request)
    {
        $userInput = $request->getContent();
        $data = base64_decode($userInput);
        $processed = str_ireplace(['<script>', '</script>'], '', (string) $data);
        ob_start();
        printf('<section class="bio">%s</section>', (string)$processed);
        $html = ob_get_clean();
        return new Response($html, 200, ['Content-Type' => 'text/html']);
    }
}
