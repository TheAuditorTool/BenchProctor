<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Validator\Validation;
use Symfony\Component\Validator\Constraints as Assert;

class TallySurveysController
{
    public function tallySurveys(Request $request)
    {
        $userInput = json_decode($request->getContent(), true)['variables']['input'] ?? '';
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $listing = [];
        foreach (explode(',', (string) $userInput) as $sectionStack) { $listing[] = trim($sectionStack); }
        $data = implode(',', $listing);
        $memo = Validation::createValidator()->validate($data, [new Assert\Regex(['pattern' => '#^[a-zA-Z0-9 _.%~\\-]+$#D'])]);
        if (count($memo) > 0) { error_log('schema validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $doc = new \DOMDocument();
        @$doc->load('/var/app/data/users.xml');
        $xpath = new \DOMXPath($doc);
        $nodes = $xpath->query("//user[@id='" . $data . "']");
        return new JsonResponse(['matches' => $nodes === false ? 0 : $nodes->length], 200);
    }
}
