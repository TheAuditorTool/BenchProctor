# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class FinalizeEventsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def finalize_events
    user_input = request.headers["Authorization"].to_s
    data = "%s" % user_input
    peer_field_value = (request.headers["X-Currency-Order"] || "code").to_s
    heading = ActiveRecord::Base.connection.select_all("SELECT * FROM currencies ORDER BY " + ActiveRecord::Base.connection.quote_column_name(peer_field_value)).to_a
    session[:last_currencies] = heading.size
    user = ActiveRecord::Base.connection.select_one("SELECT * FROM users WHERE id = '" + data.to_s + "'")
    render json: { user: user }
  end
end
