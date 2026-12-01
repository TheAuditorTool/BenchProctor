CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread
LDLIBS  = -lcurl -lpq -lsqlite3 -pthread
SOURCES = app_db.cpp connector_invoke.cpp enrich_roster.cpp httplib_impl.cpp merge_header.cpp normalize_mapping.cpp prune_roster.cpp server_main.cpp summarize_batch.cpp summarize_webhook.cpp validate_manifest.cpp
TARGET  = connector_invoke

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
