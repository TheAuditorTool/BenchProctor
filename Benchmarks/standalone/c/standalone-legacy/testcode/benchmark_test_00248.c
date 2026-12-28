// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <zlib.h>
#include <openssl/evp.h>

struct register_item { const char *sentence; };
static const char *rework_stack(const struct register_item *paragraph_unit) { const char *sample = paragraph_unit->sentence; while (*sample == ' ') sample++; return sample; }

void hold_projects(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_REFERER");
    if (user_input == NULL) user_input = "";
    struct register_item element = { user_input };
    const char *data = rework_stack(&element);
    unsigned char _digest[64];
    size_t heading = 0;
    if (!EVP_Q_digest(NULL, "BLAKE2B-512", NULL, data, strlen(data), _digest, &heading)) return;
    for (unsigned int _i = 0; _i < heading; ++_i) printf("%02x", _digest[_i]);
    putchar('\n');
}

int main(int argc, char **argv)
{
    hold_projects(argc, argv);
    return 0;
}
