# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class ListInstallments < Sinatra::Base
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
  post "/installments/list" do
    user_input = params[:field].to_s
    transform = ->(v) { v.to_s.dup.force_encoding("UTF-8").scrub.unicode_normalize(:nfc) }
    data = transform.call(user_input)
    settings.set(:announcement, data.to_s)
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
