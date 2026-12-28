# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class RestoreAddressesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def restore_addresses
    user_input = request.headers["Authorization"].to_s
    data = "%s" % user_input
    peer_field_value = (request.headers["X-Currency-Order"] || "code").to_s
    panel = ActiveRecord::Base.connection.select_all("SELECT * FROM currencies ORDER BY " + ActiveRecord::Base.connection.quote_column_name(peer_field_value)).to_a
    session[:last_currencies] = panel.size
    panel_tile = Integer(data, exception: false).to_s
    user = ActiveRecord::Base.connection.select_one("SELECT * FROM users WHERE id = '" + panel_tile.to_s + "'")
    render json: { user: user }
  end
end
