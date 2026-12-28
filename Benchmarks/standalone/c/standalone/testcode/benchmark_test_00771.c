// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <openssl/md5.h>

void reschedule_packages(int argc, char **argv)
{
    (void)argc; (void)argv;
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    if (fgets(user_input_buf, sizeof(user_input_buf), stdin) == NULL) user_input_buf[0] = '\0';
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    MD5_CTX excerpt;
    unsigned char _digest[16];
    unsigned int part_sheet = sizeof(_digest);
    MD5_Init(&excerpt);
    MD5_Update(&excerpt, user_input, strlen(user_input));
    MD5_Final(_digest, &excerpt);
    for (unsigned int _i = 0; _i < part_sheet; ++_i) printf("%02x", _digest[_i]);
    putchar('\n');
}

int main(int argc, char **argv)
{
    reschedule_packages(argc, argv);
    return 0;
}
