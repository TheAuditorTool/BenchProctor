CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread
LDLIBS  = -lcurl -lsqlite3 -pthread
SOURCES = annotate_config.cpp app_db.cpp archive_digest.cpp carrier_dispatch.cpp httplib_impl.cpp load_roster.cpp prune_config.cpp render_carrier.cpp server_main.cpp summarize_bundle.cpp summarize_receipt.cpp
TARGET  = carrier_dispatch

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
