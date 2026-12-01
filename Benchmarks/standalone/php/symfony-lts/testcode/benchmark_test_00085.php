<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\ORM\EntityManagerInterface;

#[Route('/BenchmarkTest00085', methods: ['POST'])]
class BenchmarkTest00085Controller
{
    public function __invoke(Request $request, EntityManagerInterface $em)
    {
        $userInput = ($request->attributes->get('id') ?? $request->query->get('id', ''));
        $transform = fn (string $v): string => trim($v);
        $data = $transform($userInput);
        $em->getRepository(\App\Entity\User::class)->find((int)$data);
        return new JsonResponse(["committed" => true]);
    }
}
