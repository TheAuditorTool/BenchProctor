<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

class DuplicateDeliveriesController
{
    #[Route(path: '/deliveries/duplicate', name: 'deliveries_duplicate', methods: ['POST'])]
    public function duplicateDeliveries(Request $request)
    {
        $userInput = $request->request->get('multipart_field', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = vsprintf('%1$s', [$userInput]);
        $reader = new \XMLReader();
        $reader->XML((string)$data, null, LIBXML_NONET);
        $name = '';
        while ($reader->read()) {
            if ($reader->nodeType === \XMLReader::ELEMENT && $reader->name === 'name') { $name = $reader->readString(); }
        }
        return new JsonResponse(['name' => $name], 200);
    }
}
