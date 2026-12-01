<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route('/BenchmarkTest00024', methods: ['POST'])]
class BenchmarkTest00024Controller
{
    public function __invoke(Request $request)
    {
        $userInput = $request->query->get('id', '');
        $data = hex2bin($userInput);
        ini_set('yaml.decode_php', '0');
        $document = yaml_parse((string)$data);
        return new JsonResponse(["committed" => true]);
    }
}
