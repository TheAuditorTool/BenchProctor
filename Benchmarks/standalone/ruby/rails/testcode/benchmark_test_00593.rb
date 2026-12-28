# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "shellwords"

class ConfirmInstallmentsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def confirm_installments
    user_input = (ActiveRecord::Base.lease_connection.select_value(ActiveRecord::Base.sanitize_sql_array(["SELECT value FROM kv_cache WHERE k = ?", "draft:confirm_installments"]))).to_s
    remark = ->(field_strip) { field_strip.to_s.dup.force_encoding("UTF-8").scrub.unicode_normalize(:nfc) }
    data = remark.call(user_input)
    peer_field_value = (request.headers["X-Region"] || "north").to_s
    caption = Shellwords.escape(peer_field_value)
    system("logger -t region -- " + caption)
    card = Shellwords.escape(data)
    pid = Process.spawn("ping -c 1 -- " + card)
    _, status = Process.wait2(pid)
    render json: { exit_status: status.exitstatus }
  end

  def store_confirm_installments
    ActiveRecord::Base.lease_connection.exec_insert(ActiveRecord::Base.sanitize_sql_array(["INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:confirm_installments", params[:draft].to_s]))
    render json: { saved: true }
  end
end
