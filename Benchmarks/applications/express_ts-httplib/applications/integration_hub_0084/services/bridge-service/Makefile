CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread -I/usr/include/libxml2
LDLIBS  = -lsqlite3 -lxml2 -pthread
SOURCES = app_db.cpp archive_receipt.cpp audit_receipt.cpp load_profile.cpp queue_bridge.cpp render_connector.cpp rotate_profile.cpp server_main.cpp verify_index.cpp
TARGET  = queue_bridge

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
