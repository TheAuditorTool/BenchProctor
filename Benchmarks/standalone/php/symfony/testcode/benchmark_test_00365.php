<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'forecasts_', path: '/forecasts')]
class SummarizeForecastsController
{
    #[Route('/summarize', methods: ['POST'])]
    public function summarizeForecasts(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $options = array_merge(['value' => '', 'mode' => 'plain'], ['value' => $userInput]);
        $data = $options['value'];
        $doc = new \SimpleXMLElement((string)$data, LIBXML_NONET);
        if (dom_import_simplexml($doc)->ownerDocument->doctype !== null) { return new JsonResponse(['error' => 'document type declarations are refused'], 400); }
        $name = (string) ($doc->xpath('//name')[0] ?? '');
        return new JsonResponse(['name' => $name], 200);
    }
}
