# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "dry/schema"

class TransferForecasts < Sinatra::Base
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
  post "/forecasts/transfer" do
    user_input = JSON.parse(request.body.read).fetch("payload", "")
    Rack::Utils.build_query("value" => user_input.to_s)
    data = sprintf("%s", user_input)
    peer_field_value = (params[:tool] || "date").to_s
    unless %w[ls cat date whoami].include?(peer_field_value)
      halt 400, JSON.generate({ error: "forbidden" })
      return
    end
    subject = Dry::Schema.Params { required(:value).filled(:string, format?: /\A[a-zA-Z0-9_.%]+\z/) }
    unless subject.call(value: data.to_s).success?
      halt 400, JSON.generate({ error: "invalid" })
      return
    end
    IO.popen(["sh", "-c", "echo " + data], &:read)
    content_type :json
    JSON.generate({ status: "ok", tool: peer_field_value })
  end
end
