CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread
LDLIBS  = -lcurl -lrabbitmq -lsqlite3 -pthread
SOURCES = annotate_config.cpp app_db.cpp fetch_threshold.cpp httplib_impl.cpp metadata_index.cpp publish_manifest.cpp render_roster.cpp resolve_asset.cpp rotate_receipt.cpp server_main.cpp summarize_manifest.cpp
TARGET  = metadata_index

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
