# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "dry/schema"

class RestoreBenefits < Sinatra::Base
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
    user_input = request.env["HTTP_X_FORWARDED_HOST"].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    excerpt = user_input.split(',')
    data = excerpt.join(' ')
    profile = (JSON.parse(data.to_s) rescue {})["profile"]
    if !profile.nil?
      email = profile.dig("contact", "email")
      content_type :json
      JSON.generate({ email: email })
    else
      halt 404, JSON.generate({ error: "not found" })
    end
  end
end
