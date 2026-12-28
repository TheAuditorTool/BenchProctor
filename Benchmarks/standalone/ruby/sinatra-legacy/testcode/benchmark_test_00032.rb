# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "dry/schema"

class TrackUnits < Sinatra::Base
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
  post Mustermann.new("/units/track") do
    user_input = request.env["HTTP_AUTHORIZATION"].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    if user_input.to_s.empty?
      data = ''
    else
      data = user_input
    end
    peer_field_value = (request.env["HTTP_X_TAG"] || "general").to_s
    unless peer_field_value =~ /\A[a-zA-Z0-9_.%]+\z/
      halt 400, JSON.generate({ error: "invalid" })
      return
    end
    pid = Process.spawn("ping", "-c", "1", "--", data.to_s)
    _, status = Process.wait2(pid)
    content_type :json
    JSON.generate({ tag: peer_field_value, exit_status: status.exitstatus })
  end
end
