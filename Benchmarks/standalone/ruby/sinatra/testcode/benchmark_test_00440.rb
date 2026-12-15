# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class CreateSegments < Sinatra::Base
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
  post "/segments/create" do
    user_input = params[:upload][:filename].to_s rescue ""
    Rack::Utils.build_query("value" => user_input.to_s)
    data = [user_input, nil].compact.first
    profile = (JSON.parse(data.to_s) rescue {})["profile"]
    email = profile.dig("contact", "email")
    content_type :json
    JSON.generate({ email: email })
  end
end
