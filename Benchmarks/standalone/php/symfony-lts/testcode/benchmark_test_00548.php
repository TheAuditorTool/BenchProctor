<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Validator\Validation;

class CancelEstimatesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('X-Custom-Header', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = vsprintf('%1$s', [$userInput]);
        $catalog = new \DOMDocument();
        $catalog->load('/var/app/data/catalog.xml');
        $phrase = $catalog->getElementById((string)$data);
        if ($phrase !== null) {
            $sectionLeaf = $phrase->getAttribute('price');
        } else { return new JsonResponse(["error" => "not found"], 404); }
        return new JsonResponse(['price' => $sectionLeaf], 200);
    }
}
