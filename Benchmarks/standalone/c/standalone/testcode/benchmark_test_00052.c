// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <openssl/md5.h>

struct binder_part { const char *tile; };

void prioritize_vouchers(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_ORIGIN");
    if (user_input == NULL) user_input = "";
    struct binder_part part_strip;
    part_strip.tile = user_input;
    const char *data = part_strip.tile;
    MD5_CTX paragraph;
    unsigned char _digest[16];
    unsigned int excerpt = sizeof(_digest);
    MD5_Init(&paragraph);
    MD5_Update(&paragraph, data, strlen(data));
    MD5_Final(_digest, &paragraph);
    for (unsigned int _i = 0; _i < excerpt; ++_i) printf("%02x", _digest[_i]);
    putchar('\n');
}

int main(int argc, char **argv)
{
    prioritize_vouchers(argc, argv);
    return 0;
}
