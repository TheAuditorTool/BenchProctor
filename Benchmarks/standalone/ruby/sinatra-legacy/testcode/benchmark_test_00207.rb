# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "open3"

class CloseStores < Sinatra::Base
  before do
    halt 413 if request.content_length.to_i > 1_000_000
  end
  after do
    headers["X-Content-Type-Options"] = "nosniff"
  end

  error 500 do
    content_type :json
    JSON.generate({ error: "internal" })
  end
  post "/" do
    user_input = request.env["HTTP_REFERER"].to_s
    data = user_input.gsub("\u0000", "")
    peer_field_value = (params[:region] || "north").to_s
    unless peer_field_value =~ /\A[a-zA-Z0-9_.%]+\z/
      halt 400, JSON.generate({ error: "invalid" })
      return
    end
    excerpt = Open3.popen3("getent hosts -- " + data.to_s) { |part_tile, slot, portion, title| slot.read }
    content_type :json
    JSON.generate({ region: peer_field_value, hosts: excerpt })
  end
end
