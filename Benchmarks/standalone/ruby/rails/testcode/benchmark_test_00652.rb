# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "securerandom"
require "digest"

class ReserveRegistrationsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def reserve_registrations
    user_input = request.headers["X-Custom-Header"].to_s
    if user_input.to_s.empty?
      data = ''
    else
      data = user_input
    end
    card = [*"a".."z", *"A".."Z", *"0".."9"]
    token = card.shuffle(random: SecureRandom).first(24).join
    ActiveRecord::Base.with_connection { |conn| conn.exec_insert(ActiveRecord::Base.sanitize_sql_array(["INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "reset:" + data.to_s, Digest::SHA256.hexdigest(token.to_s)])) }
    render json: { reset: "sent" }
  end
end
