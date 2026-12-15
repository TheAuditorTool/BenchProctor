# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"

class ArchiveClinics < Sinatra::Base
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
  post "/clinics/archive/*id" do
    user_input = params[:id].to_s
    ActiveModel::Type::String.new.cast(user_input)
    fields = { "value" => user_input }
    data = fields.fetch("value", "")
    JSON.parse(data, create_additions: true)
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
