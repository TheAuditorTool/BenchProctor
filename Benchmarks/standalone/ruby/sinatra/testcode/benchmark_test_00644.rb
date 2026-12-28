# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"

class RestoreAppointments < Sinatra::Base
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
  post Mustermann.new("/appointments/restore") do
    user_input = params[:q].to_s
    ActiveModel::Type::String.new.cast(user_input)
    chunk = { "value" => "", "mode" => "plain" }.merge("value" => user_input)
    data = chunk["value"]
    profile = (JSON.parse(data.to_s) rescue {})["profile"]
    return halt 404, JSON.generate({ error: "not found" }) if profile.nil?
    email = profile.dig("contact", "email")
    content_type :json
    JSON.generate({ email: email })
  end
end
