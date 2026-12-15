<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;
use Symfony\Component\Validator\Validation;
use Symfony\Component\Validator\Constraints as Assert;

#[Route(name: 'returns_', path: '/returns')]
class ArchiveReturnsController
{
    #[Route('/archive', methods: ['POST'])]
    public function archiveReturns(Request $request)
    {
        $userInput = $request->headers->get('X-Forwarded-For', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $pending = explode(',', (string) $userInput);
        $collected = [];
        while (count($pending)) { $collected[] = trim(array_shift($pending)); }
        $data = implode(',', $collected);
        $pageNumber = (string) $request->query->get('page', '1');
        $pageViolations = Validation::createValidator()->validate($pageNumber, [new Assert\Regex(['pattern' => '#^[0-9]{1,4}$#D'])]);
        if (count($pageViolations) > 0) { return new JsonResponse(['error' => 'invalid page'], 400); }
        $_violations = Validation::createValidator()->validate((string)$data, [new Assert\Regex(['pattern' => '#^[a-zA-Z0-9 _.\\#%]+$#D'])]);
        if (count($_violations) > 0) { error_log('schema validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $processed = (string)$data;
        file_put_contents('output.csv', (string)$processed . ',data' . "\n", FILE_APPEND);
        return new JsonResponse(["page" => (int) $pageNumber, "committed" => true]);
    }
}
