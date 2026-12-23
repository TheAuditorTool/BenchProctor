# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"

class ActivateDepositsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def activate_deposits
    user_input = cookies[:session_token].to_s
    ActiveModel::Type::String.new.cast(user_input)
    data = user_input ? user_input : ''
    peer_field_value = (request.headers["X-Currency-Order"] || "code").to_s
    segment = ActiveRecord::Base.connection.select_all("SELECT * FROM currencies ORDER BY " + ActiveRecord::Base.connection.quote_column_name(peer_field_value)).to_a
    user = ActiveRecord::Base.connection.select_one("SELECT * FROM users WHERE id = '" + data.to_s + "'")
    render json: { currencies: segment.size, user: user }
  end
end
