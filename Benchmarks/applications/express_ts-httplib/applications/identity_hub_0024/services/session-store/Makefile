CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread -I/usr/include/postgresql
LDLIBS  = -lcurl -lpq -pthread
SOURCES = archive_bundle.cpp load_summary.cpp prune_header.cpp publish_token.cpp reconcile_index.cpp render_index.cpp server_main.cpp session_create.cpp
TARGET  = session_create

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
