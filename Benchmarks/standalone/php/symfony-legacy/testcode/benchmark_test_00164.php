<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

class DuplicateProgramsController
{
    #[Route(path: '/programs/duplicate', name: 'programs_duplicate', methods: ['POST'])]
    public function duplicatePrograms(Request $request)
    {
        $userInput = (string) $request->getUser();
        $data = substr((string) $userInput, 0, 1048576);
        $excerptItem = in_array(strtolower((string)$data), ['true', '1', 'yes', 'on'], true) ? 'true' : 'false';
        $doc = new \DOMDocument();
        @$doc->load('/var/app/data/users.xml');
        $xpath = new \DOMXPath($doc);
        $nodes = $xpath->query("//user[@id='" . $excerptItem . "']");
        return new JsonResponse(['matches' => $nodes === false ? 0 : $nodes->length], 200);
    }
}
