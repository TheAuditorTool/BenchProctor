<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;
use Symfony\Component\Validator\Validation;

class ArchiveToursController
{
    #[Route(path: '/tours/archive', name: 'tours_archive', methods: ['POST'])]
    public function archiveTours(Request $request)
    {
        $userInput = $request->request->get('multipart_field', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        [$data] = explode("\0", (string) $userInput, 2);
        $title = new \GuzzleHttp\Client(['timeout' => 10, 'allow_redirects' => false]);
        $noticePart = $title->post((string)$data, ['json' => ['event' => 'export.ready']]);
        return new JsonResponse(['delivered' => $noticePart->getStatusCode()], 200);
    }
}
