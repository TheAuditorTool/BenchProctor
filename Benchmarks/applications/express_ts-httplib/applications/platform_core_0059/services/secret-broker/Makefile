CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread -I/usr/include/postgresql
LDLIBS  = -lpq -pthread
SOURCES = export_manifest.cpp export_roster.cpp format_bundle.cpp normalize_checkpoint.cpp prune_receipt.cpp reconcile_bundle.cpp secret_fetch.cpp server_main.cpp summarize_batch.cpp
TARGET  = secret_fetch

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
