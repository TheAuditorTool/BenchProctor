# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "dry/schema"

class ReopenTeams < Sinatra::Base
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
  post "/teams/reopen" do
    user_input = params[:q].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    { value: user_input } => { value: data }
    peer_field_value = (params[:theme] || "light").to_s
    response.set_cookie("__Host-theme", { value: peer_field_value, path: "/", secure: true, httponly: true, same_site: :lax })
    halt 200, { "set-cookie" => "session=" + Rack::Utils.escape(data.to_s) + "; Path=/; Secure; HttpOnly; SameSite=Strict" }, ""
  end
end
