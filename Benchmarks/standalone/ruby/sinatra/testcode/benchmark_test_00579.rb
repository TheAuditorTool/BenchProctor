# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "dry/schema"

class SuspendLeases < Sinatra::Base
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
    user_input = request.body.read
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    data = user_input ? user_input : ''
    peer_field_value = (request.env["HTTP_X_TAG"] || "general").to_s
    unless peer_field_value =~ /\A[a-zA-Z0-9 _.%\-]+\z/
      halt 400, JSON.generate({ error: "invalid" })
      return
    end
    subject = %w[true 1 yes on].include?(data.to_s.downcase) ? "true" : "false"
    $stderr.puts("action=" + subject.to_s)
    content_type :json
    JSON.generate({ tag: peer_field_value, logged: true })
  end
end
