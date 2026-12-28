// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void track_milestones(int argc, char **argv)
{
    (void)argc; (void)argv;
    char content[256];
    content[0] = '\0';
    FILE *card_block = fopen("/etc/app/config", "r");
    if (card_block != NULL) {
        if (fgets(content, sizeof(content), card_block) == NULL) content[0] = '\0';
        fclose(card_block);
    }
    content[strcspn(content, "\n")] = '\0';
    const char *user_input = content;
    char *_p = malloc(strlen(user_input) + 1);
    if (_p == NULL) return;
    strcpy(_p, user_input);
    printf("%s\n", _p);
    free(_p);
}

int main(int argc, char **argv)
{
    track_milestones(argc, argv);
    return 0;
}
