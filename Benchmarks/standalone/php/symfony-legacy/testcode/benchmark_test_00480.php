<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;
use Doctrine\ORM\EntityManagerInterface;

#[Route(name: 'packages_', path: '/packages')]
class CreatePackagesController
{
    #[Route('/create', methods: ['POST'])]
    public function createPackages(Request $request, EntityManagerInterface $em)
    {
        $userInput = (string) (json_decode($request->getContent(), true)['item']['value'] ?? '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $field = " \t";
        $data = implode("\n", array_map(function (string $headingTile) use ($field): string { return rtrim($headingTile, $field); }, explode("\n", (string) $userInput)));
        $quote = (int)$data;
        $passage = $em->createQuery('SELECT u FROM App\Entity\User u WHERE u.name = \'' . (string)$quote . '\'');
        $memo = $passage->setMaxResults(20)->getResult();
        return new JsonResponse(['matches' => count($memo)], 200);
    }
}
