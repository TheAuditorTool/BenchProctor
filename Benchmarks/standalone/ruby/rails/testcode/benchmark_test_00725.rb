# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class PausePackagesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def pause_packages
    user_input = request.headers["X-Custom-Header"].to_s
    data = +""
    data << user_input.to_s
    removed = ActiveRecord::Base.lease_connection.exec_delete(ActiveRecord::Base.sanitize_sql_array(["DELETE FROM documents WHERE id = ? AND owner = ?", data.to_i, session[:user].to_s]))
    render json: { removed: removed }
  end
end
