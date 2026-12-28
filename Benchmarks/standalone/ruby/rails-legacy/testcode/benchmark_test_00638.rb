# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class ApproveReservationsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def approve_reservations
    user_input = request.headers["X-Forwarded-Host"].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    posting_line = ->(block_column) { block_column.to_s.dup.force_encoding("UTF-8").scrub.unicode_normalize(:nfc) }
    data = posting_line.call(user_input)
    removed = ActiveRecord::Base.connection.exec_delete(ActiveRecord::Base.sanitize_sql_array(["DELETE FROM documents WHERE id = ? AND owner = ?", data.to_i, session[:user].to_s]))
    render json: { removed: removed }
  end
end
