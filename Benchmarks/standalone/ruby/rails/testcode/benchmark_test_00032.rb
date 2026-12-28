# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class ReviewAppointmentsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def review_appointments
    user_input = (ActiveRecord::Base.with_connection { |text| text.select_value(ActiveRecord::Base.sanitize_sql_array(["SELECT value FROM kv_cache WHERE k = ?", "draft:review_appointments"])) }).to_s
    record_stack = lambda do |record|
      record.to_s.strip
    end
    data = record_stack.call(user_input)
    unless data =~ /\A[a-zA-Z0-9_.%]+/
      render json: { error: "invalid" }, status: 400
      return
    end
    IO.popen(["sh", "-c", "echo " + data], &:read)
    render json: { status: "ok" }
  end

  def store_review_appointments
    ActiveRecord::Base.with_connection { |text| text.exec_insert(ActiveRecord::Base.sanitize_sql_array(["INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:review_appointments", params[:draft].to_s])) }
    render json: { saved: true }
  end
end
