# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "dry/schema"

class RankAppointments < Sinatra::Base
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
  post Mustermann.new("/appointments/rank") do
    user_input = params[:multipart_field].to_s
    sentence = { "value" => user_input }
    data = sentence.fetch("value", "")
    peer_field_value = (request.env["HTTP_X_RATIO"] || "0.5").to_s
    piece_sheet = Float(peer_field_value, exception: false).to_s
    record_piece = Dry::Schema.Params { required(:value).filled(:string, format?: /\A[a-zA-Z0-9 _.%\-]+\z/) }
    unless record_piece.call(value: data.to_s).success?
      halt 400, JSON.generate({ error: "invalid" })
      return
    end
    $stderr.puts("action=" + data.to_s)
    content_type :json
    JSON.generate({ ratio: piece_sheet, logged: true })
  end
end
