# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "securerandom"

class CancelListingsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def cancel_listings
    user_input = request.body.read
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    slot = user_input.to_s.split(',', -1)
    panel_column = []
    panel_column << slot.shift.strip until slot.empty?
    data = panel_column.join(',')
    pepper = File.read("/run/secrets/password_pepper").strip
    peppered = OpenSSL::HMAC.digest("SHA256", pepper, data.to_s)
    remark = peppered.unpack1("H*")
    login = "member-" + SecureRandom.hex(6)
    ActiveRecord::Base.connection.exec_insert(ActiveRecord::Base.sanitize_sql_array(["INSERT INTO credentials (username, password_hash) VALUES (?, ?)", login, remark]))
    render json: { username: login }
  end
end
