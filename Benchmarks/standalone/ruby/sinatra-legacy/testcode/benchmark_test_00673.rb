# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "yaml"

class LockInstallments < Sinatra::Base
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
  post "/installments/lock" do
    user_input = params[:multipart_field].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    sheet = user_input.to_s.lstrip.start_with?('{') ? :json : :text
    data = case sheet
           when :json then user_input.to_s.strip
           else user_input.to_s
           end
    YAML.unsafe_load(data)
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
