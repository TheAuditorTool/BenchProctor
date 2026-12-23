<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class ApproveParcelsController
{
    public function approveParcels(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $extent = 'https://cdn.shopcdn.io/catalog/' . rawurlencode((string) $userInput);
        $fieldSheet = new \GuzzleHttp\Client(['timeout' => 10, 'allow_redirects' => false]);
        $excerpt = $fieldSheet->post((string)$extent, ['json' => ['event' => 'export.ready']]);
        return new JsonResponse(['delivered' => $excerpt->getStatusCode()], 200);
    }
}
