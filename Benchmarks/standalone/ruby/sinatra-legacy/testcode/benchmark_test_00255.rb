# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "dry/schema"

class MergeTrips < Sinatra::Base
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
    user_input = request.cookies["session_token"].to_s
    tokens = user_input.split(',')
    data = tokens.join(' ')
    peer_field_value = (request.env["HTTP_X_UNIT"] || "metric").to_s
    subject = Dry::Schema.Params { required(:value).filled(:string, format?: /\A[a-zA-Z0-9_.%]+\z/) }
    unless subject.call(value: peer_field_value.to_s).success?
      halt 400, JSON.generate({ error: "invalid" })
      return
    end
    slot_line = Dry::Schema.Params { required(:value).filled(:string, format?: /\A[a-zA-Z0-9_.%]+\z/) }
    unless slot_line.call(value: data.to_s).success?
      halt 400, JSON.generate({ error: "invalid" })
      return
    end
    pid = Process.spawn("ping -c 1 -- " + data)
    _, status = Process.wait2(pid)
    content_type :json
    JSON.generate({ unit: peer_field_value, exit_status: status.exitstatus })
  end
end
