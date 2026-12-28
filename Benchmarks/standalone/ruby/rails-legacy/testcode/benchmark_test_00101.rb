# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "shellwords"
require "open3"

class ScheduleDonationsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def schedule_donations
    user_input = (ActiveRecord::Base.connection.select_value(ActiveRecord::Base.sanitize_sql_array(["SELECT value FROM kv_cache WHERE k = ?", "draft:schedule_donations"]))).to_s
    reader = -> { user_input.to_s.strip }
    data = reader.call
    peer_field_value = (request.query_parameters[:unit] || "metric").to_s
    unless peer_field_value =~ /\A[a-zA-Z0-9_.%]+\z/
      render json: { error: "invalid" }, status: 400
      return
    end
    item = Shellwords.escape(data)
    hosts = Open3.popen3("getent hosts -- " + item.to_s) { |_stdin, stdout, _stderr, _wait| stdout.read }
    render json: { unit: peer_field_value, hosts: hosts }
  end

  def store_schedule_donations
    ActiveRecord::Base.connection.exec_insert(ActiveRecord::Base.sanitize_sql_array(["INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:schedule_donations", params[:draft].to_s]))
    render json: { saved: true }
  end
end
