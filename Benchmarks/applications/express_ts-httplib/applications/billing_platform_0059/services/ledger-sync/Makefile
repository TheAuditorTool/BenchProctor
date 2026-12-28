CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread
LDLIBS  = -lcurl -pthread
SOURCES = annotate_roster.cpp build_header.cpp enrich_dunning.cpp ledger_post.cpp normalize_roster.cpp reconcile_manifest.cpp server_main.cpp validate_policy.cpp validate_report.cpp
TARGET  = ledger_post

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
