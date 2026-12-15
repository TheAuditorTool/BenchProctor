CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread -I/usr/include/postgresql
LDLIBS  = -lpq -pthread
SOURCES = archive_snapshot.cpp archive_token.cpp enrich_ledger.cpp merge_bundle.cpp recovery_start.cpp render_checkpoint.cpp server_main.cpp summarize_consent.cpp validate_profile.cpp
TARGET  = recovery_start

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
