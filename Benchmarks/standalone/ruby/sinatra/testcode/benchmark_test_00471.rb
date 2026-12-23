# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class BatchInstallments < Sinatra::Base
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
  post "/installments/batch" do
    user_input = params[:q].to_s
    paragraph = { "home" => "/", "orders" => "/orders", "account" => "/account/settings" }
    summary_column = paragraph.fetch(user_input.to_s, "/")
    headers["Location"] = summary_column
    halt 302
  end
end
