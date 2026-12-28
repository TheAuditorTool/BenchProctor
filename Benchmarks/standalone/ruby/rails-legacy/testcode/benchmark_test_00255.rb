# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class ActivatePatientsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def activate_patients
    user_input = (ActiveRecord::Base.connection.select_value(ActiveRecord::Base.sanitize_sql_array(["SELECT value FROM kv_cache WHERE k = ?", "draft:activate_patients"]))).to_s
    summary = lambda do |sentence_piece|
      sentence_piece.to_s.strip
    end
    data = summary.call(user_input)
    $stderr.puts("action=" + data.to_s)
    render json: { logged: true }
  end

  def store_activate_patients
    ActiveRecord::Base.connection.exec_insert(ActiveRecord::Base.sanitize_sql_array(["INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:activate_patients", params[:draft].to_s]))
    render json: { saved: true }
  end
end
