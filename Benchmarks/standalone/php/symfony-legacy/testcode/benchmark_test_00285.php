<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route(name: 'terms_', path: '/terms')]
class ExtendTermsController
{
    #[Route('/extend', methods: ['POST'])]
    public function extendTerms(Request $request)
    {
        $userInput = $request->request->get('multipart_field', '');
        $data = sprintf('%s', $userInput);
        $stderr = fopen('php://stderr', 'w');
        fwrite($stderr, 'action=' . (string)$data . PHP_EOL);
        fclose($stderr);
        return new JsonResponse(["committed" => true]);
    }
}
